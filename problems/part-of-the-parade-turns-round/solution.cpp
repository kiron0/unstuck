#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, a, b;
    cin >> n >> a >> b;
    vector<int> next(n + 1);
    for (int& follower : next) cin >> follower;
    int before = 0;
    for (int place = 1; place < a; place++) before = next[before];
    int last = next[before];
    for (int round = a; round < b; round++) {
        int moved = next[last];
        next[last] = next[moved];
        next[moved] = next[before];
        next[before] = moved;
    }
    cout << next[0] << "\n";
    for (int i = 1; i <= n; i++) cout << next[i] << (i < n ? " " : "\n");
}
