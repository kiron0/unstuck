#include <bits/stdc++.h>
using namespace std;

int rows[9], cols[9], boxes[9], ways = 0;
vector<pair<int, int>> places;

void flip(int row, int col, int digit) {
    rows[row] ^= digit;
    cols[col] ^= digit;
    boxes[row / 3 * 3 + col / 3] ^= digit;
}

int allowed(int row, int col) {
    return 511 & ~(rows[row] | cols[col] | boxes[row / 3 * 3 + col / 3]);
}

void fill_from(size_t start) {
    if (start == places.size()) {
        ways++;
        return;
    }
    auto less = [](pair<int, int> one, pair<int, int> other) {
        return __builtin_popcount(allowed(one.first, one.second)) < __builtin_popcount(allowed(other.first, other.second));
    };
    size_t tightest = min_element(places.begin() + start, places.end(), less) - places.begin();
    swap(places[start], places[tightest]);
    auto [row, col] = places[start];
    for (int digits = allowed(row, col); digits && ways <= 1000; digits &= digits - 1) {
        int digit = digits & -digits;
        flip(row, col, digit);
        fill_from(start + 1);
        flip(row, col, digit);
    }
    swap(places[start], places[tightest]);
}

int main() {
    for (int row = 0; row < 9; row++) {
        string line;
        cin >> line;
        for (int col = 0; col < 9; col++) {
            if (line[col] == '.') {
                places.push_back({row, col});
                continue;
            }
            int digit = 1 << (line[col] - '1');
            if (!(allowed(row, col) & digit)) {
                cout << 0 << '\n';
                return 0;
            }
            flip(row, col, digit);
        }
    }
    fill_from(0);
    if (ways > 1000) cout << "many\n";
    else cout << ways << '\n';
}
