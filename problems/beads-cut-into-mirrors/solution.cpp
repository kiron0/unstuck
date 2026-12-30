#include <bits/stdc++.h>
using namespace std;

int main() {
    string beads;
    cin >> beads;
    int n = int(beads.size());
    vector<vector<bool>> mirror(n + 1, vector<bool>(n + 1));
    for (int start = n - 1; start >= 0; start--) {
        for (int end = start + 1; end <= n; end++) {
            bool inside = end - start <= 2 || mirror[start + 1][end - 1];
            mirror[start][end] = inside && beads[start] == beads[end - 1];
        }
    }
    vector<string> ways;
    string way;
    function<void(int)> cut = [&](int start) {
        if (start == n) {
            ways.push_back(way);
            return;
        }
        size_t old = way.size();
        for (int end = start + 1; end <= n; end++) {
            if (!mirror[start][end]) continue;
            if (start) way += ' ';
            way += beads.substr(start, end - start);
            cut(end);
            way.resize(old);
        }
    };
    cut(0);
    cout << ways.size() << '\n';
    for (const string &line : ways) cout << line << '\n';
}
