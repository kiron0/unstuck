#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    vector<int> before(n + 1), behind(n + 1);
    while (q--) {
        string step;
        int a, b;
        cin >> step >> a;
        if (step == "join") {
            cin >> b;
            behind[a] = b;
            before[b] = a;
        } else {
            behind[before[a]] = 0;
            before[a] = 0;
        }
    }

    for (int first = 1; first <= n; first++) {
        if (before[first]) continue;
        cout << first;
        for (int car = behind[first]; car; car = behind[car]) cout << ' ' << car;
        cout << '\n';
    }
}
