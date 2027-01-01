#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> row(n);
    for (int &block : row) cin >> block;

    for (int jump = 1 << 19; jump > 0; jump /= 2) {
        if (static_cast<int>(row.size()) <= jump) continue;
        int left = static_cast<int>(row.size()) - jump;
        for (int i = 0; i < left; i++) row[i] ^= row[i + jump];
        row.resize(left);
    }
    cout << row[0] << '\n';
}
