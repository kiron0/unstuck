#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

int main() {
    string flags;
    cin >> flags;
    int n = flags.size();
    string row = flags + flags;
    int paint = 0, best = n;
    for (int i = 0; i < 2 * n; i++) {
        paint += row[i] != "rb"[i % 2];
        if (i >= n) paint -= row[i - n] != "rb"[(i - n) % 2];
        if (i >= n - 1) best = min({best, paint, n - paint});
    }
    cout << best << "\n";
}
