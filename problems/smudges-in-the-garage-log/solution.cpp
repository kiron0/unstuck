#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string log;
        cin >> log;
        auto fits = [&](char in) {
            int cars = 0;
            for (char mark : log) {
                cars += mark == in || mark == '?' ? 1 : -1;
                if (cars < 0) return false;
            }
            return true;
        };
        bool forwards = fits('+');
        reverse(log.begin(), log.end());
        cout << (forwards && fits('-') ? "yes" : "no") << '\n';
    }
}
