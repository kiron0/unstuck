#include <algorithm>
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
        long long total = 0, largest = 0;
        for (int i = 0; i < n; i++) {
            long long pile;
            cin >> pile;
            total += pile;
            largest = max(largest, pile);
        }
        bool first_wins = total % 2 == 1 || largest > total - largest;
        cout << (first_wins ? "first" : "second") << "\n";
    }
}
