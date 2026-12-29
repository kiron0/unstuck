#include <bits/stdc++.h>
using namespace std;

vector<array<int, 26>> child(1);
vector<int> finish(1);

int count(const string& pattern, size_t at, int node) {
    if (at == pattern.size()) return finish[node];
    if (pattern[at] != '?') {
        int next = child[node][pattern[at] - 'a'];
        return next ? count(pattern, at + 1, next) : 0;
    }
    int sum = 0;
    for (int next : child[node]) {
        if (next) sum += count(pattern, at + 1, next);
    }
    return sum;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    while (n--) {
        string word;
        cin >> word;
        int node = 0;
        for (char letter : word) {
            if (!child[node][letter - 'a']) {
                child[node][letter - 'a'] = child.size();
                child.push_back({});
                finish.push_back(0);
            }
            node = child[node][letter - 'a'];
        }
        finish[node] = 1;
    }

    while (q--) {
        string pattern;
        cin >> pattern;
        cout << count(pattern, 0, 0) << '\n';
    }
}
