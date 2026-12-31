#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const long long mod = 1000000007;
    int n, m;
    cin >> n >> m;
    int width = m + 2;
    vector<int> heights(width * (n + 2)), fields;
    for (int row = 1; row <= n; row++) {
        for (int column = 1; column <= m; column++) {
            cin >> heights[row * width + column];
            fields.push_back(row * width + column);
        }
    }
    sort(fields.begin(), fields.end(), [&](int a, int b) { return heights[a] > heights[b]; });

    vector<int> longest(heights.size());
    vector<long long> walks(heights.size());
    int best = 0;
    long long total = 0;
    for (int field : fields) {
        int rest = 0;
        long long count = 1;
        for (int next : {field - 1, field + 1, field - width, field + width}) {
            if (heights[next] <= heights[field]) continue;
            if (longest[next] > rest) {
                rest = longest[next];
                count = 0;
            }
            if (longest[next] == rest) count = (count + walks[next]) % mod;
        }
        longest[field] = rest + 1;
        walks[field] = count;
        if (longest[field] > best) {
            best = longest[field];
            total = 0;
        }
        if (longest[field] == best) total = (total + count) % mod;
    }
    cout << best << ' ' << total << '\n';
}
