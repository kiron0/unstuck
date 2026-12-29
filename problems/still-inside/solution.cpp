#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> scans(n);
    int mix = 0;
    for (int& badge : scans) {
        cin >> badge;
        mix ^= badge;
    }

    int digit = mix & -mix, one = 0;
    for (int badge : scans) {
        if (badge & digit) one ^= badge;
    }
    int other = mix ^ one;

    cout << min(one, other) << ' ' << max(one, other) << '\n';
}
