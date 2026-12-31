#include <bits/stdc++.h>
using namespace std;

struct Question {
    int index, from, to, top, block;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> kinds(n + 1);
    for (int i = 1; i <= n; i++) cin >> kinds[i];
    vector<vector<int>> links(n + 1);
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        links[a].push_back(b);
        links[b].push_back(a);
    }

    vector<int> walk(2 * n), enter(n + 1, -1), leave(n + 1, 2 * n);
    vector<vector<int>> above(16, vector<int>(n + 1));
    vector<int> open = {1};
    for (int time = 0; time < 2 * n; time++) {
        int mark = open.back();
        open.pop_back();
        int place = abs(mark);
        walk[time] = place;
        if (mark < 0) {
            leave[place] = time;
            continue;
        }
        enter[place] = time;
        open.push_back(-place);
        for (int next : links[place]) {
            if (next == above[0][place]) continue;
            above[0][next] = place;
            open.push_back(next);
        }
    }
    for (int step = 0; step + 1 < 16; step++)
        for (int place = 1; place <= n; place++) above[step + 1][place] = above[step][above[step][place]];

    auto contains = [&](int a, int b) { return enter[a] <= enter[b] && leave[b] <= leave[a]; };
    int size = max(1, (int)(2 * n / sqrt(q)));
    vector<Question> questions(q);
    for (int i = 0; i < q; i++) {
        int a, b;
        cin >> a >> b;
        if (enter[a] > enter[b]) swap(a, b);
        int turn = a;
        if (!contains(a, b)) {
            for (int step = 15; step >= 0; step--)
                if (!contains(above[step][turn], b)) turn = above[step][turn];
            turn = above[0][turn];
        }
        int from = turn == a ? enter[a] : leave[a];
        questions[i] = {i, from, enter[b], turn == a ? 0 : turn, from / size};
    }
    sort(questions.begin(), questions.end(), [](const Question &x, const Question &y) {
        if (x.block != y.block) return x.block < y.block;
        return x.block % 2 ? x.to > y.to : x.to < y.to;
    });

    vector<int> counts(n + 1), answers(q);
    vector<char> inside(n + 1);
    int different = 0;
    auto toggle = [&](int place) {
        int kind = kinds[place];
        inside[place] = !inside[place];
        if (inside[place]) different += counts[kind]++ == 0;
        else different -= --counts[kind] == 0;
    };
    int low = 0, high = -1;
    for (const Question &question : questions) {
        while (low > question.from) toggle(walk[--low]);
        while (high < question.to) toggle(walk[++high]);
        while (low < question.from) toggle(walk[low++]);
        while (high > question.to) toggle(walk[high--]);
        bool missing = question.top > 0 && counts[kinds[question.top]] == 0;
        answers[question.index] = different + missing;
    }
    for (int answer : answers) cout << answer << '\n';
}
