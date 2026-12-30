#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, q;
    cin >> n >> q;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int day;
            cin >> day;
            cout << bitset<30>(day ^ day >> 1).to_string().substr(30 - n) << '\n';
        } else {
            string text;
            cin >> text;
            int day = stoi(text, nullptr, 2);
            for (int shift = 1; shift < 32; shift *= 2) day ^= day >> shift;
            cout << day << '\n';
        }
    }
}
