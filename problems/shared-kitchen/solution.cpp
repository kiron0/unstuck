#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    int all = (1 << k) - 1;
    vector<int> recipes(n), inside(all + 1);
    for (int& recipe : recipes) {
        string row;
        cin >> row;
        recipe = stoi(row, nullptr, 2);
        inside[recipe]++;
    }
    long long pairs = -inside[0];

    for (int bit = 1; bit <= all; bit *= 2) {
        for (int set = 0; set <= all; set++) {
            if (set & bit) inside[set] += inside[set ^ bit];
        }
    }

    for (int recipe : recipes) pairs += inside[all ^ recipe];
    cout << pairs / 2 << '\n';
}
