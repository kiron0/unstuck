#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> plates(n);
    int total = 0;
    for (int &biscuits : plates) {
        cin >> biscuits;
        total ^= biscuits;
    }
    if (total == 0) {
        cout << -1 << '\n';
        return 0;
    }

    int highest = 1;
    while (highest <= total / 2) highest *= 2;
    int i = 0;
    while (!(plates[i] & highest)) i++;
    cout << i + 1 << ' ' << plates[i] - (plates[i] ^ total) << '\n';
}
