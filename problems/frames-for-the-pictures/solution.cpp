#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pictures(n), frames(m);
    for (auto &[width, height] : pictures) cin >> width >> height;
    for (auto &[width, height] : frames) cin >> width >> height;
    sort(pictures.begin(), pictures.end());
    sort(frames.begin(), frames.end());

    multiset<int> waiting;
    size_t at = 0;
    int framed = 0;
    for (auto [width, height] : frames) {
        while (at < pictures.size() && pictures[at].first <= width) waiting.insert(pictures[at++].second);
        auto it = waiting.upper_bound(height);
        if (it == waiting.begin()) continue;
        waiting.erase(prev(it));
        framed++;
    }
    cout << framed << '\n';
}
