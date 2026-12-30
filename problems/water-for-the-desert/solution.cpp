#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> water(n, vector<int>(m));
    for (auto &row : water) for (int &place : row) cin >> place;
    vector<int> need(m + 1, INT_MAX);
    need[m - 1] = 0;
    for (int i = n - 1; i >= 0; i--) {
        for (int j = m - 1; j >= 0; j--) need[j] = max(0, min(need[j], need[j + 1]) - water[i][j]);
    }
    cout << need[0] << '\n';
}
