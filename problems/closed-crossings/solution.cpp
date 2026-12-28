#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007;

int main() {
    int h, w, n;
    cin >> h >> w >> n;
    vector<pair<int, int>> closed(n);
    for (auto &[r, c] : closed) {
        cin >> r >> c;
        r--, c--;
    }
    sort(closed.begin(), closed.end());
    closed.push_back({h - 1, w - 1});

    vector<long long> factorial(h + w, 1), inverse(h + w, 1);
    for (int i = 2; i < h + w; i++) {
        factorial[i] = factorial[i - 1] * i % M;
        inverse[i] = (M - M / i) * inverse[M % i] % M;
    }
    for (int i = 2; i < h + w; i++) inverse[i] = inverse[i] * inverse[i - 1] % M;
    auto ways = [&](int down, int right) {
        return factorial[down + right] * inverse[down] % M * inverse[right] % M;
    };

    vector<long long> first;
    for (auto [row, column] : closed) {
        long long count = ways(row, column);
        for (size_t j = 0; j < first.size(); j++) {
            auto [r, c] = closed[j];
            if (c <= column) count += M - first[j] * ways(row - r, column - c) % M;
        }
        first.push_back(count % M);
    }

    cout << first[n] << '\n';
}
