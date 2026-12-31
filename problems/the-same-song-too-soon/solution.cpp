#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, broken = 0;
    cin >> n >> k;
    map<int, int> last;
    for (int place = 1; place <= n; place++) {
        int song;
        cin >> song;
        int &before = last[song];
        if (before && place - before <= k) broken++;
        before = place;
    }
    cout << broken << '\n';
}
