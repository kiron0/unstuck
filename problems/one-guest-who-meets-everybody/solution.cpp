#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> from(n), to(n);
    for (int i = 0; i < n; i++) cin >> from[i] >> to[i];
    vector<int> coming = from, leaving = to;
    sort(coming.begin(), coming.end());
    sort(leaving.begin(), leaving.end());
    long best = n;
    for (int i = 0; i < n; i++) {
        long early = lower_bound(leaving.begin(), leaving.end(), from[i]) - leaving.begin();
        long late = coming.end() - upper_bound(coming.begin(), coming.end(), to[i]);
        best = min(best, early + late);
    }
    cout << best << "\n";
}
