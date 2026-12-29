#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<int> bars(m + 1);
    int most = 0;
    while (n--) {
        string row;
        cin >> row;
        for (int col = 0; col < m; col++) bars[col] = row[col] == '.' ? bars[col] + 1 : 0;

        vector<pair<int, int>> rising;
        for (int col = 0; col <= m; col++) {
            int start = col;
            while (!rising.empty() && rising.back().first > bars[col]) {
                auto [height, from] = rising.back();
                rising.pop_back();
                most = max(most, height * (col - from));
                start = from;
            }
            rising.push_back({bars[col], start});
        }
    }
    cout << most << '\n';
}
