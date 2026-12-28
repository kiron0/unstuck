#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    long long k;
    cin >> n >> m >> k;
    vector<long long> trains(n), hotels(m);
    for (auto& price : trains) cin >> price;
    for (auto& price : hotels) cin >> price;
    sort(trains.begin(), trains.end());
    sort(hotels.begin(), hotels.end());

    auto tripsUpTo = [&](long long price) {
        long long trips = 0;
        int fit = m;
        for (long long train : trains) {
            while (fit > 0 && train + hotels[fit - 1] > price) fit--;
            trips += fit;
        }
        return trips;
    };

    long long low = trains[0] + hotels[0];
    long long high = trains[n - 1] + hotels[m - 1];
    while (low < high) {
        long long middle = (low + high) / 2;
        if (tripsUpTo(middle) >= k) high = middle;
        else low = middle + 1;
    }

    cout << low << '\n';
}
