#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> concerts(n);
    for (auto &[first, last] : concerts) cin >> first >> last;
    sort(concerts.begin(), concerts.end());

    priority_queue<int, vector<int>, greater<>> open;
    int heard = 0, day = 0;
    size_t next = 0;
    while (next < concerts.size() || !open.empty()) {
        if (open.empty()) day = max(day, concerts[next].first);
        while (next < concerts.size() && concerts[next].first <= day) open.push(concerts[next++].second);
        while (!open.empty() && open.top() < day) open.pop();
        if (open.empty()) continue;
        open.pop();
        heard++;
        day++;
    }
    cout << heard << '\n';
}
