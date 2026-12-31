#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string row;
    cin >> row;
    int n = int(row.size()), total = n, longest = 0, from = 0;
    vector<int> first(2 * n + 1, -1);
    first[total] = 0;
    for (int i = 1; i <= n; i++) {
        total += row[i - 1] == 'R' ? 1 : -1;
        if (first[total] < 0) first[total] = i;
        if (i - first[total] > longest) {
            longest = i - first[total];
            from = first[total] + 1;
        }
    }
    cout << longest << ' ' << from << '\n';
}
