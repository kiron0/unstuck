#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<pair<int, int>> groups(n);
    for (auto &[end, start] : groups) cin >> start >> end;
    sort(groups.begin(), groups.end());
    multiset<int> waiting;
    for (int i = 0; i < k; i++) waiting.insert(0);
    int happy = 0;
    for (const auto &[end, start] : groups) {
        auto court = waiting.upper_bound(start);
        if (court == waiting.begin()) continue;
        waiting.erase(prev(court));
        waiting.insert(end);
        happy++;
    }
    cout << happy << '\n';
}
