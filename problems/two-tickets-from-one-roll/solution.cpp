#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long low, high;
        cin >> low >> high;
        int digits = 0;
        while (low >> digits != high >> digits) digits++;
        cout << (1LL << digits) - 1 << "\n";
    }
}
