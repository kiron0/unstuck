#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> changes(n + 1);
    for (int i = 0; i < n; i++) {
        long long height;
        cin >> height;
        changes[i] -= height;
    }
    for (int i = 0; i < n; i++) {
        long long height;
        cin >> height;
        changes[i] += height;
    }

    long long steps = 0, before = 0;
    for (long long change : changes) {
        steps += max(0LL, change - before);
        before = change;
    }
    cout << steps << "\n";
}
