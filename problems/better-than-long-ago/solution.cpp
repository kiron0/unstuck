#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> lengths(n), starts;
    for (int day = 0; day < n; day++) {
        cin >> lengths[day];
        if (starts.empty() || lengths[day] < lengths[starts.back()]) starts.push_back(day);
    }

    int best = 0;
    for (int day = n - 1; day > best; day--)
        while (!starts.empty() && lengths[starts.back()] <= lengths[day]) {
            best = max(best, day - starts.back());
            starts.pop_back();
        }
    cout << best << '\n';
}
