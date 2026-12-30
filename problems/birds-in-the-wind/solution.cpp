#include <bits/stdc++.h>
using namespace std;

using big = unsigned long long;

big mixed(big value) {
    value += 0x9e3779b97f4a7c15;
    value = (value ^ value >> 30) * 0xbf58476d1ce4e5b9;
    value = (value ^ value >> 27) * 0x94d049bb133111eb;
    return value ^ value >> 31;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    vector<int> above(n + 1), birds(n + 1, 1);
    for (int bird = 2; bird <= n; bird++) cin >> above[bird];

    vector<big> shape(n + 1, 1);
    unordered_set<big> seen;
    int largest = 0;
    for (int bird = n; bird >= 1; bird--) {
        if (!seen.insert(shape[bird]).second) largest = max(largest, birds[bird]);
        shape[above[bird]] += mixed(shape[bird]);
        birds[above[bird]] += birds[bird];
    }
    cout << seen.size() << ' ' << largest << '\n';
}
