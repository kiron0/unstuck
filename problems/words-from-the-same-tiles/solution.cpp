#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> words(n);
    unordered_map<string, int> places;
    vector<pair<int, int>> groups;
    for (int i = 0; i < n; i++) {
        cin >> words[i];
        string name = words[i];
        sort(name.begin(), name.end());
        auto [place, fresh] = places.try_emplace(name, int(groups.size()));
        if (fresh) groups.push_back({i, 0});
        groups[place->second].second++;
    }
    pair<int, int> largest{0, 0};
    for (const auto &group : groups) {
        if (group.second > largest.second) largest = group;
    }
    cout << groups.size() << ' ' << largest.second << ' ' << words[largest.first] << '\n';
}
