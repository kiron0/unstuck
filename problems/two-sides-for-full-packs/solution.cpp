#include <iostream>
#include <map>
#include <numeric>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long k;
    cin >> n >> k;
    map<long long, long long> counts;
    for (int i = 0; i < n; i++) {
        long long plank;
        cin >> plank;
        counts[gcd(plank, k)]++;
    }
    long long ways = 0;
    for (auto [part, count] : counts) {
        for (auto [other, amount] : counts) {
            if (other > part) break;
            if (part * other % k != 0) continue;
            ways += part == other ? count * (count - 1) / 2 : count * amount;
        }
    }
    cout << ways << "\n";
}
