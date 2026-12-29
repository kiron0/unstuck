#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> kept(30);
    int numbers = 1;
    while (n--) {
        int rest;
        cin >> rest;
        for (int lamp = 29; lamp >= 0 && rest; lamp--) {
            if (!(rest >> lamp & 1)) continue;
            if (!kept[lamp]) {
                kept[lamp] = rest;
                numbers *= 2;
                break;
            }
            rest ^= kept[lamp];
        }
    }

    int best = 0;
    for (int lamp = 29; lamp >= 0; lamp--) best = max(best, best ^ kept[lamp]);
    cout << best << ' ' << numbers << '\n';
}
