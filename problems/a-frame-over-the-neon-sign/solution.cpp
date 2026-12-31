#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    size_t n, q;
    string text;
    cin >> n >> q >> text;
    vector<vector<char>> same(n + 2, vector<char>(n + 2));
    vector<vector<int>> inside(n + 2, vector<int>(n + 2));
    for (size_t a = n; a >= 1; a--) {
        int count = 0;
        for (size_t b = a; b <= n; b++) {
            if (text[a - 1] == text[b - 1] && (b - a < 2 || same[a + 1][b - 1])) {
                same[a][b] = 1;
                count++;
            }
            inside[a][b] = inside[a + 1][b] + count;
        }
    }
    while (q--) {
        size_t a, b;
        cin >> a >> b;
        cout << inside[a][b] << '\n';
    }
}
