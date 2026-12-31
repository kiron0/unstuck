#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        string locker;
        cin >> locker;
        if (isalpha((unsigned char)locker[0])) {
            long long number = 0;
            for (char letter : locker) number = number * 26 + (letter - 'a' + 1);
            cout << number << '\n';
        } else {
            string name;
            for (long long number = stoll(locker); number > 0; number = (number - 1) / 26)
                name += (char)('a' + (number - 1) % 26);
            reverse(name.begin(), name.end());
            cout << name << '\n';
        }
    }
}
