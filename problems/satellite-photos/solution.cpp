#include <bits/stdc++.h>
using namespace std;

vector<int> heights, counts;
vector<long long> covered;

void cover(int node, int left, int right, int from, int to, int change) {
    if (to <= left || right <= from) return;
    if (from <= left && right <= to) {
        counts[node] += change;
    } else {
        int middle = (left + right) / 2;
        cover(2 * node, left, middle, from, to, change);
        cover(2 * node + 1, middle, right, from, to, change);
    }
    if (counts[node]) covered[node] = heights[right] - heights[left];
    else covered[node] = right - left > 1 ? covered[2 * node] + covered[2 * node + 1] : 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<array<int, 4>> events;
    for (int i = 0; i < n; i++) {
        int x1, y1, x2, y2;
        cin >> x1 >> y1 >> x2 >> y2;
        events.push_back({x1, y1, y2, 1});
        events.push_back({x2, y1, y2, -1});
        heights.push_back(y1);
        heights.push_back(y2);
    }
    sort(events.begin(), events.end());
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());
    counts.resize(4 * heights.size());
    covered.resize(4 * heights.size());

    auto place = [&](int height) { return lower_bound(heights.begin(), heights.end(), height) - heights.begin(); };
    long long area = 0, before = 0;
    for (auto [x, y1, y2, change] : events) {
        area += covered[1] * (x - before);
        cover(1, 0, heights.size() - 1, place(y1), place(y2), change);
        before = x;
    }
    cout << area << '\n';
}
