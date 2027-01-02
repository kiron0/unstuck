#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> favourite(n + 1), fans(n + 1), chain(n + 1, 1), done(n + 1), ends;
    for (int i = 1; i <= n; i++) {
        cin >> favourite[i];
        fans[favourite[i]]++;
    }
    for (int i = 1; i <= n; i++) {
        if (fans[i] == 0) ends.push_back(i);
    }
    for (size_t i = 0; i < ends.size(); i++) {
        int person = ends[i], next = favourite[person];
        done[person] = 1;
        chain[next] = max(chain[next], chain[person] + 1);
        if (--fans[next] == 0) ends.push_back(next);
    }
    int largest = 0, pairs = 0;
    for (int i = 1; i <= n; i++) {
        int ring = 0;
        for (int at = i; !done[at]; at = favourite[at]) {
            done[at] = 1;
            ring++;
        }
        if (ring == 2) pairs += chain[i] + chain[favourite[i]];
        largest = max(largest, ring);
    }
    cout << max(largest, pairs) << "\n";
}
