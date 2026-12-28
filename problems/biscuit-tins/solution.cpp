#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t, k;
    cin >> t >> k;
    vector<int> amounts(k), tins(t);
    for (int &amount : amounts) cin >> amount;
    for (int &tin : tins) cin >> tin;

    int largest = *max_element(tins.begin(), tins.end());
    vector<int> grundy(largest + 1);
    for (int size = 0; size <= largest; size++) {
        int reached = 0;
        for (int amount : amounts) {
            if (amount <= size) reached |= 1 << grundy[size - amount];
        }
        while (reached >> grundy[size] & 1) grundy[size]++;
    }

    int all = 0;
    for (int tin : tins) all ^= grundy[tin];
    int wins = 0;
    for (int tin : tins) {
        for (int amount : amounts) {
            if (amount <= tin && (all ^ grundy[tin] ^ grundy[tin - amount]) == 0) wins++;
        }
    }

    cout << wins << '\n';
}
