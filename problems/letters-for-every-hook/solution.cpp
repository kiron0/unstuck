#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string word;
    cin >> n >> word;
    vector<int> masks(n), spare(64), left(6);
    for (char letter : word) left[letter - 'a']++;
    for (int& mask : masks) {
        string hook;
        cin >> hook;
        for (char letter : hook) mask |= 1 << (letter - 'a');
        for (int set = 1; set < 64; set++) spare[set] += (set & mask) != 0;
    }
    for (int set = 1; set < 64; set++) {
        for (int kind = 0; kind < 6; kind++) {
            if (set >> kind & 1) spare[set] -= left[kind];
        }
        if (spare[set] < 0) {
            cout << "impossible\n";
            return 0;
        }
    }
    string result;
    for (int mask : masks) {
        for (int kind = 0; kind < 6; kind++) {
            if (!(mask >> kind & 1) || left[kind] == 0) continue;
            bool fine = true;
            for (int set = 1; set < 64; set++) {
                if ((set & mask) && !(set >> kind & 1) && spare[set] == 0) fine = false;
            }
            if (!fine) continue;
            left[kind]--;
            for (int set = 1; set < 64; set++) {
                if ((set & mask) && !(set >> kind & 1)) spare[set]--;
            }
            result += char('a' + kind);
            break;
        }
    }
    cout << result << "\n";
}
