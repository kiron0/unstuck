#include <bits/stdc++.h>
using namespace std;

using Point = complex<double>;

void transform(vector<Point> &row) {
    size_t size = row.size();
    for (size_t i = 1, j = 0; i < size; i++) {
        size_t bit = size >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(row[i], row[j]);
    }
    vector<Point> circle(size / 2);
    for (size_t i = 0; i < size / 2; i++) circle[i] = polar(1.0, 2 * acos(-1.0) * double(i) / double(size));
    for (size_t half = 1; half < size; half *= 2) {
        for (size_t start = 0; start < size; start += 2 * half) {
            for (size_t i = 0; i < half; i++) {
                Point one = row[start + i], other = row[start + i + half] * circle[i * (size / 2 / half)];
                row[start + i] = one + other;
                row[start + i + half] = one - other;
            }
        }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, n, m;
    cin >> k >> n >> m;
    size_t size = 1;
    while (size < size_t(2 * k + 1)) size *= 2;
    vector<Point> row(size);
    while (n--) {
        int price;
        cin >> price;
        row[price] += Point(1, 0);
    }
    while (m--) {
        int price;
        cin >> price;
        row[price] += Point(0, 1);
    }
    transform(row);
    for (Point &value : row) value *= value;
    transform(row);
    for (int total = 2; total <= 2 * k; total++) {
        if (total > 2) cout << ' ';
        cout << llround(row[size - size_t(total)].imag() / double(size) / 2);
    }
    cout << '\n';
}
