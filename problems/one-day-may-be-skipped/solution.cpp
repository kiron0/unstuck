#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    const long long never = -1000000000000000000LL;
    long long full = never, skipped = never, best = never;
    for (int i = 0; i < n; i++) {
        long long points;
        cin >> points;
        skipped = max(skipped + points, full);
        full = max(full, 0LL) + points;
        best = max({best, full, skipped});
    }
    cout << best << "\n";
}
