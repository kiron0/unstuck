#include <bits/stdc++.h>
using namespace std;

const int most = 100005;
int n, q, snow[most], above[most], level[most], below[most], heavy[most], head[most], place[most], used, tree[2 * most];
vector<int> joined[most];

int deepest(int low, int high) {
    int answer = 0;
    for (low += n, high += n + 1; low < high; low /= 2, high /= 2) {
        if (low % 2) answer = max(answer, tree[low++]);
        if (high % 2) answer = max(answer, tree[--high]);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n >> q;
    for (int hut = 1; hut <= n; hut++) cin >> snow[hut];
    for (int i = 1; i < n; i++) {
        int a, b;
        cin >> a >> b;
        joined[a].push_back(b);
        joined[b].push_back(a);
    }
    vector<int> order = {1};
    for (int i = 0; i < (int)order.size(); i++) {
        int hut = order[i];
        for (int next : joined[hut]) {
            if (next == above[hut]) continue;
            above[next] = hut;
            level[next] = level[hut] + 1;
            order.push_back(next);
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int hut = order[i], up = above[hut];
        below[hut]++;
        below[up] += below[hut];
        if (up && (!heavy[up] || below[hut] > below[heavy[up]])) heavy[up] = hut;
    }
    for (int start : order) {
        if (head[start]) continue;
        for (int hut = start; hut; hut = heavy[hut]) {
            head[hut] = start;
            place[hut] = used++;
            tree[n + place[hut]] = snow[hut];
        }
    }
    for (int i = n - 1; i > 0; i--) tree[i] = max(tree[2 * i], tree[2 * i + 1]);
    while (q--) {
        int kind, a, b;
        cin >> kind >> a >> b;
        if (kind == 1) {
            int i = n + place[a];
            tree[i] = b;
            for (i /= 2; i; i /= 2) tree[i] = max(tree[2 * i], tree[2 * i + 1]);
            continue;
        }
        int answer = 0;
        for (; head[a] != head[b]; a = above[head[a]]) {
            if (level[head[a]] < level[head[b]]) swap(a, b);
            answer = max(answer, deepest(place[head[a]], place[a]));
        }
        auto [low, high] = minmax(place[a], place[b]);
        cout << max(answer, deepest(low, high)) << '\n';
    }
}
