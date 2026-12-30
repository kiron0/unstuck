#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> cards(n + 1);
    for (int i = 1; i <= n; i++) cin >> cards[i];
    vector<array<int, 4>> questions(q);
    int size = int(1.5 * n / sqrt(q)) + 1;
    for (int i = 0; i < q; i++) {
        int first, last;
        cin >> first >> last;
        int block = first / size;
        questions[i] = {block, block % 2 ? -last : last, first, i};
    }
    sort(questions.begin(), questions.end());
    vector<int> count(100001);
    vector<long long> answers(q);
    int from = 1, to = 0;
    long long pairs = 0;
    for (const auto &[block, end, first, place] : questions) {
        int last = abs(end);
        while (from > first) pairs += count[cards[--from]]++;
        while (to < last) pairs += count[cards[++to]]++;
        while (from < first) pairs -= --count[cards[from++]];
        while (to > last) pairs -= --count[cards[to--]];
        answers[place] = pairs;
    }
    for (long long answer : answers) cout << answer << '\n';
}
