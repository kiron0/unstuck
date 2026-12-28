#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long k;
    cin >> n >> k;

    map<long long, int> seen;
    long long pairs = 0;
    while (n--) {
        long long tilt;
        cin >> tilt;
        long long r = ((tilt % k) + k) % k;
        auto partner = seen.find((k - r) % k);
        if (partner != seen.end()) pairs += partner->second;
        seen[r]++;
    }

    cout << pairs << '\n';
}
