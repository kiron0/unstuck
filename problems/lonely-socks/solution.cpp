#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> before(n + 1);
    unordered_map<int, int> latest;
    for (int sock = 1; sock <= n; sock++) {
        int colour;
        cin >> colour;
        before[sock] = latest[colour];
        latest[colour] = sock;
    }

    vector<vector<pair<int, int>>> questions(n + 1);
    for (int i = 0; i < q; i++) {
        int a, b;
        cin >> a >> b;
        questions[b].push_back({a, i});
    }

    vector<int> tree(n + 1), answers(q);
    auto change = [&](int at, int by) {
        for (; at > 0 && at <= n; at += at & -at) tree[at] += by;
    };
    auto upTo = [&](int at) {
        int sum = 0;
        for (; at > 0; at -= at & -at) sum += tree[at];
        return sum;
    };

    for (int sock = 1; sock <= n; sock++) {
        change(sock, 1);
        change(before[sock], -2);
        change(before[before[sock]], 1);
        for (auto [a, i] : questions[sock]) answers[i] = upTo(sock) - upTo(a - 1);
    }

    for (int answer : answers) cout << answer << '\n';
}
