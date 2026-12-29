#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int rows, cols;
    long long k;
    cin >> rows >> cols >> k;
    vector city(rows, vector<long long>(cols));
    for (auto& row : city) {
        for (long long& block : row) cin >> block;
    }

    long long rectangles = 0;
    vector<long long> totals(cols + 1), wanted(cols + 1);
    vector<int> order(cols + 1);
    for (int top = 0; top < rows; top++) {
        vector<long long> sums(cols);
        for (int bottom = top; bottom < rows; bottom++) {
            for (int c = 0; c < cols; c++) {
                sums[c] += city[bottom][c];
                totals[c + 1] = totals[c] + sums[c];
            }
            iota(order.begin(), order.end(), 0);
            sort(order.begin(), order.end(), [&](int one, int other) {
                return pair(totals[one], one) < pair(totals[other], other);
            });
            for (int c = 1; c <= cols; c++) {
                long long before = totals[c] - k;
                auto low = lower_bound(order.begin(), order.end(), before, [&](int i, long long value) { return totals[i] < value; });
                auto high = lower_bound(low, order.end(), c, [&](int i, int place) { return totals[i] == before && i < place; });
                rectangles += high - low;
            }
        }
    }
    cout << rectangles << '\n';
}
