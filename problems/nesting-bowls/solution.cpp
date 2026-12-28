#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<pair<int, int>> bowls(n);
    for (auto &[width, height] : bowls) cin >> width >> height;

    sort(bowls.begin(), bowls.end(), [](const auto &a, const auto &b) {
        return a.first != b.first ? a.first < b.first : a.second > b.second;
    });

    vector<int> ends;
    for (auto [width, height] : bowls) {
        auto place = lower_bound(ends.begin(), ends.end(), height);
        if (place == ends.end()) ends.push_back(height);
        else *place = height;
    }

    cout << ends.size() << '\n';
}
