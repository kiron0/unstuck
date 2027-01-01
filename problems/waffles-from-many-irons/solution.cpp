#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long waffles;
    cin >> n >> waffles;
    vector<long long> irons(n);
    for (long long &seconds : irons) cin >> seconds;

    long long time = 0;
    for (int bit = 50; bit >= 0; bit--) {
        long long later = time + (1LL << bit), sum = 0;
        for (long long seconds : irons) {
            sum += later / seconds;
            if (sum >= waffles) break;
        }
        if (sum < waffles) time = later;
    }
    cout << time + 1 << '\n';
}
