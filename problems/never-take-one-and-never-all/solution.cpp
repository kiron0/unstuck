#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        bool wins = false;
        if (n % 2 == 0) wins = (n & (n - 1)) != 0 || __builtin_ctz(n) % 2 == 0;
        cout << (wins ? "first" : "second") << "\n";
    }
}
