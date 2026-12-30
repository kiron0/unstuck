#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> library(n), cafe(m), both;
    for (auto &[start, end] : library) cin >> start >> end;
    for (auto &[start, end] : cafe) cin >> start >> end;
    int i = 0, j = 0;
    while (i < n && j < m) {
        int start = max(library[i].first, cafe[j].first);
        int end = min(library[i].second, cafe[j].second);
        if (start < end) both.push_back({start, end});
        if (library[i].second < cafe[j].second) {
            i++;
        } else {
            j++;
        }
    }
    cout << both.size() << '\n';
    for (const auto &[start, end] : both) cout << start << ' ' << end << '\n';
}
