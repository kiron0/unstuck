#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    long long k;
    cin >> n >> k;
    vector<long long> totals(n + 1);
    for (int i = 1; i <= n; i++) {
        cin >> totals[i];
        totals[i] += totals[i - 1];
    }

    deque<int> starts;
    int shortest = n + 1, first = 0;
    for (int day = 0; day <= n; day++) {
        while (!starts.empty() && totals[day] - totals[starts.front()] >= k) {
            if (day - starts.front() < shortest) {
                shortest = day - starts.front();
                first = starts.front() + 1;
            }
            starts.pop_front();
        }
        while (!starts.empty() && totals[starts.back()] >= totals[day]) starts.pop_back();
        starts.push_back(day);
    }

    if (first) cout << shortest << ' ' << first << '\n';
    else cout << -1 << '\n';
}
