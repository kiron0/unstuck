#include <algorithm>
#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m;
    cin >> n >> m;
    long long total = 0, largest = 0;
    for (int i = 0; i < n; i++) {
        long long count;
        cin >> count;
        total += count;
        largest = max(largest, count);
    }
    long long rest = total - largest;
    cout << rest + min(largest, m * (rest + 1)) << "\n";
}
