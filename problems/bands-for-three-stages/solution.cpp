#include <bits/stdc++.h>
using namespace std;

vector<long long> bestSums(const vector<long long> &gains, size_t count) {
    priority_queue<long long, vector<long long>, greater<>> heap;
    vector<long long> sums(gains.size() + 1);
    for (size_t i = 0; i < gains.size(); i++) {
        heap.push(gains[i]);
        sums[i + 1] = sums[i] + gains[i];
        if (heap.size() > count) {
            sums[i + 1] -= heap.top();
            heap.pop();
        }
    }
    return sums;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, x, y;
    cin >> n >> x >> y;
    vector<array<long long, 3>> bands(n);
    long long total = 0;
    for (auto &band : bands) {
        cin >> band[0] >> band[1] >> band[2];
        total += band[2];
    }
    sort(bands.begin(), bands.end(), [](const auto &p, const auto &q) { return p[0] - p[1] > q[0] - q[1]; });

    vector<long long> first(n), second(n);
    for (int i = 0; i < n; i++) {
        first[i] = bands[i][0] - bands[i][2];
        second[n - 1 - i] = bands[i][1] - bands[i][2];
    }
    vector<long long> left = bestSums(first, x), right = bestSums(second, y);
    long long gain = LLONG_MIN;
    for (int cut = x; cut <= n - y; cut++) gain = max(gain, left[cut] + right[n - cut]);
    cout << total + gain << '\n';
}
