#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    vector<int> days(n);
    for (int& day : days) cin >> day;
    if (m * k > n) {
        cout << -1 << "\n";
        return 0;
    }
    int low = 1, high = *max_element(days.begin(), days.end());
    while (low < high) {
        int middle = low + (high - low) / 2;
        long long clubs = 0, run = 0;
        for (int day : days) {
            run = day <= middle ? run + 1 : 0;
            if (run == k) {
                clubs++;
                run = 0;
            }
        }
        if (clubs >= m) high = middle;
        else low = middle + 1;
    }
    cout << low << "\n";
}
