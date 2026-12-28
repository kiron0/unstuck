#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    vector<long long> houses(n);
    for (auto &house : houses) cin >> house;
    sort(houses.begin(), houses.end());

    auto enough = [&](long long reach) {
        int lamps = 0;
        long long lit = -1;
        for (long long house : houses) {
            if (house > lit) {
                lamps++;
                lit = house + 2 * reach;
            }
        }
        return lamps <= k;
    };

    long long low = 0, high = 1'000'000'000;
    while (low < high) {
        long long middle = (low + high) / 2;
        if (enough(middle)) high = middle;
        else low = middle + 1;
    }

    cout << low << '\n';
}
