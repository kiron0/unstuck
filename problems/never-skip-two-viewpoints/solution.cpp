#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> score(n);
    for (long long &value : score) cin >> value, value *= 1000;

    auto possible = [&](long long average) {
        long long stop = 0, skip = 0;
        for (long long value : score) {
            long long best = max(stop, skip);
            skip = stop;
            stop = best + value - average;
        }
        return max(stop, skip) >= 0;
    };

    long long low = 0, high = *max_element(score.begin(), score.end()) + 1;
    while (high - low > 1) {
        long long middle = (low + high) / 2;
        (possible(middle) ? low : high) = middle;
    }
    cout << low << '\n';
}
