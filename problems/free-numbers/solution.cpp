#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<bool> taken(n + k + 1);
    for (int i = 0; i < n; i++) {
        int number;
        cin >> number;
        if (number >= 1 && number <= n + k) taken[number] = true;
    }

    for (int number = 1; k; number++) {
        if (taken[number]) continue;
        cout << number << (--k ? ' ' : '\n');
    }
}
