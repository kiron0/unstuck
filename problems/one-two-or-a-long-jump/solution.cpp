#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        if (k % 3 == 0) n %= k + 1;
        cout << (k % 3 == 0 && n == k ? k : n % 3) << "\n";
    }
}
