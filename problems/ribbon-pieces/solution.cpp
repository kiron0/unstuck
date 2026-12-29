#include <bits/stdc++.h>
using namespace std;

const int MOST = 200000;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, g;
    cin >> n >> g;
    vector<int> ribbons(MOST + 1);
    while (n--) {
        int length;
        cin >> length;
        ribbons[length]++;
    }

    vector<long long> exact(MOST + 1);
    for (int size = MOST / g * g; size >= g; size -= g) {
        long long together = 0, larger = 0;
        for (int multiple = size; multiple <= MOST; multiple += size) {
            together += ribbons[multiple];
            larger += exact[multiple];
        }
        exact[size] = together * (together - 1) / 2 - larger;
    }
    cout << exact[g] << '\n';
}
