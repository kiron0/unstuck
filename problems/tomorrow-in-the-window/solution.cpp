#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> row(n);
    for (int& number : row) cin >> number;
    next_permutation(row.begin(), row.end());
    for (int number : row) cout << number << ' ';
    cout << '\n';
}
