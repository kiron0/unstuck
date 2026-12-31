#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    map<string, int> wishes;
    for (int i = 0; i < n; i++) {
        string song;
        cin >> song;
        wishes[song]++;
    }
    vector<pair<int, string>> list;
    for (const auto &[song, times] : wishes) list.push_back({-times, song});
    partial_sort(list.begin(), list.begin() + k, list.end());
    for (int i = 0; i < k; i++) cout << list[i].second << ' ' << -list[i].first << '\n';
}
