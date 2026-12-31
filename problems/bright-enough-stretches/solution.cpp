#include <bits/stdc++.h>
using namespace std;

const int BITS = 30;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<array<int, 2>> branch(2);
    vector<int> count(2);
    auto add = [&](int value) {
        int at = 1;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            int digit = value >> bit & 1;
            if (!branch[at][digit]) {
                branch[at][digit] = int(branch.size());
                branch.push_back({0, 0});
                count.push_back(0);
            }
            at = branch[at][digit];
            count[at]++;
        }
    };

    int value = 0;
    long long stretches = 0;
    add(0);
    while (n--) {
        int number;
        cin >> number;
        value ^= number;
        int at = 1;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            int other = 1 - (value >> bit & 1);
            if (k >> bit & 1) {
                at = branch[at][other];
            } else {
                stretches += count[branch[at][other]];
                at = branch[at][1 - other];
            }
        }
        stretches += count[at];
        add(value);
    }
    cout << stretches << '\n';
}
